from flask import Flask, jsonify

app = Flask(__name__)


@app.route("/helloWord", methods=["GET"])
def hello_word():
    """Return a JSON greeting for the /helloWord endpoint."""
    return jsonify({"message": "Hello World"}), 200

@app.router("/testK1",methods=["GET"])
def testK1():
    return jsonify({"message":"testK1"}),200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

