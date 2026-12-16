import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cj9jq7bdj.css';
import '../../css/a/a9vfzddmv.css';
import '../../css/g/g0v-krcec.css';
import '../../css/v/vqp-9qbii.css';
import '../../css/e/e3awkg28t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="cj9jq7bdj wm-shadow"/><path class="a9vfzddmv wm-shadow"/><path class="g0v-krcec"/><path class="vqp-9qbii"/><path class="e3awkg28t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:snowboard"} {...others} />);
}

export default Component;
