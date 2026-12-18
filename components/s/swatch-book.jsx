import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zvkl21bth.css';
import '../../css/k/kvewscchp.css';
import '../../css/h/hoydmxz6j.css';
import '../../css/j/jwr4c-b-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zvkl21bth"/><path class="kvewscchp"/><path class="hoydmxz6j"/><path class="jwr4c-b-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:swatch-book"} {...others} />);
}

export default Component;
