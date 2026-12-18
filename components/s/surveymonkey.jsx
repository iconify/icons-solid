import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xo3d5lbfv.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="xo3d5lbfv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:surveymonkey"} {...others} />);
}

export default Component;
