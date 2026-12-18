import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7q9cg9gy.css';
import '../../css/r/rflnz1scq.css';
import '../../css/p/ph0zs8b3y.css';
import '../../css/n/ngyannbnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="c7q9cg9gy"/><path class="rflnz1scq"/><circle class="ph0zs8b3y"/><path class="ngyannbnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-waiting"} {...others} />);
}

export default Component;
