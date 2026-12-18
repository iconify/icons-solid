import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jfxkanb9t.css';
import '../../css/d/dhzqi6b4w.css';
import '../../css/b/bmoq_bc5i.css';
import '../../css/a/ar8t_nb5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="jfxkanb9t"/><path class="dhzqi6b4w"/><path class="bmoq_bc5i"/><path class="ar8t_nb5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:store"} {...others} />);
}

export default Component;
