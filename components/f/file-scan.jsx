import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n4vpmybpj.css';
import '../../css/p/pmhd9rmcf.css';
import '../../css/h/hj3pqimsx.css';
import '../../css/l/l5wiy7bag.css';
import '../../css/m/mgnetqb2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="n4vpmybpj wm-shadow"/><path class="pmhd9rmcf"/><path class="hj3pqimsx"/><path class="l5wiy7bag"/><path class="mgnetqb2y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:file-scan"} {...others} />);
}

export default Component;
