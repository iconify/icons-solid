import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/b/bin3bjb8z.css';
import '../../css/s/spapblb_s.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/f/fpwzl187g.css';
import '../../css/c/cu1elch6e.css';
import '../../css/y/yu9il7bdq.css';
import '../../css/j/jomu10b4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="7" x2="11.5" y1="7.5" y2="7.5"/><circle class="bin3bjb8z"/><circle class="spapblb_s"/><circle class="k5cuun4bu"/><circle class="fpwzl187g"/><circle class="cu1elch6e"/><circle class="yu9il7bdq"/><circle class="jomu10b4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drum-machine"} {...others} />);
}

export default Component;
