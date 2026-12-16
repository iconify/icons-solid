import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/o--d-nq8z.css';
import '../../css/x/xokpdqrgs.css';
import '../../css/h/hlfk8216j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="o--d-nq8z wm-shadow"/><path class="wm-shadow xokpdqrgs"/><path class="hlfk8216j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:recycle"} {...others} />);
}

export default Component;
