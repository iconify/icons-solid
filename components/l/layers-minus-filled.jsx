import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y4gmi9b4w.css';
import '../../css/b/bchw283_g.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/u/u6wuh1xnt.css';
import '../../css/r/ry1pfrbvy.css';
import '../../css/i/ilkzfqb4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y4gmi9b4w"/><path class="bchw283_g"/><path class="fqc6w8b5l"/><path class="u6wuh1xnt"/><path class="ry1pfrbvy"/><path class="ilkzfqb4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layers-minus-filled"} {...others} />);
}

export default Component;
