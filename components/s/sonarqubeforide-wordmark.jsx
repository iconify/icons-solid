import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rmddqvbyy.css';
import '../../css/q/qtc95p2bs.css';
import '../../css/q/qmkby-z3f.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="rmddqvbyy"/><path class="qtc95p2bs"/><path class="qmkby-z3f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:sonarqubeforide-wordmark"} {...others} />);
}

export default Component;
