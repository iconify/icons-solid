import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kw3_hbc7y.css';
import '../../css/y/yfzuobbii.css';

const viewBox = {"width":855.82,"height":797.278};
const content = `<path class="kw3_hbc7y"/><path class="yfzuobbii"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:sony-music"} {...others} />);
}

export default Component;
