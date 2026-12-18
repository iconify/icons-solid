import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xglklabzt.css';
import '../../css/t/t0o-1hb4s.css';
import '../../css/k/kfzuuwg0v.css';
import '../../css/f/fyhrnbgdw.css';
import '../../css/c/ceiezbc_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="xglklabzt"/><path class="t0o-1hb4s"/><line x1="9.44" x2="7.75" y1="11.74" y2="13.25"/><line x1="14.56" x2="16.25" y1="11.74" y2="13.25"/><circle class="kfzuuwg0v"/><circle class="fyhrnbgdw"/><path class="ceiezbc_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sloth"} {...others} />);
}

export default Component;
