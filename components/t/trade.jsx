import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f4w-7hbpj.css';
import '../../css/z/z-l10bb-g.css';
import '../../css/n/nrd986bia.css';
import '../../css/y/yov_cfbbo.css';
import '../../css/u/u1vazhbdh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="f4w-7hbpj"/><line x1="6.75" x2="6.75" y1="3" y2="5.75"/><circle class="z-l10bb-g"/><line x1="17" x2="17" y1="15.75" y2="18.25"/><path class="nrd986bia"/><path class="yov_cfbbo"/><path class="u1vazhbdh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trade"} {...others} />);
}

export default Component;
