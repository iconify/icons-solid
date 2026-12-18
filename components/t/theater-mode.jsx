import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qafj09h4h.css';
import '../../css/m/m9vqxgfbq.css';
import '../../css/j/j8dyuh2gh.css';
import '../../css/f/fh1skbc4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qafj09h4h"/><path class="m9vqxgfbq"/><path class="j8dyuh2gh"/><path class="fh1skbc4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:theater-mode"} {...others} />);
}

export default Component;
