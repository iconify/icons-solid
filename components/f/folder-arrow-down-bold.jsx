import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fag-5_bsb.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="fag-5_bsb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:folder-arrow-down-bold"} {...others} />);
}

export default Component;
