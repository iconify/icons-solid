import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/z8b7mjkdd.css';
import '../../css/a/avt0t2qpj.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/f/fzsprd62p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="z8b7mjkdd"/><path class="avt0t2qpj"/><path class="ey-iqibqg"/><path class="fzsprd62p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:code-circle"} {...others} />);
}

export default Component;
