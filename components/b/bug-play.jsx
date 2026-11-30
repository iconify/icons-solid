import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ivg5p4boe.css';
import '../../css/o/o8k08hb_z.css';
import '../../css/f/f0bc2hbkl.css';
import '../../css/a/aczc4fb0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ivg5p4boe"/><path class="o8k08hb_z"/><path class="f0bc2hbkl"/><path class="aczc4fb0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bug-play"} {...others} />);
}

export default Component;
