import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xcb7lyagm.css';
import '../../css/y/y-8vchkvu.css';
import '../../css/g/gggs9db-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xcb7lyagm"/><line x1="12" x2="12" y1="13.5" y2="15.5"/><rect class="y-8vchkvu"/><path class="gggs9db-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:carrier-pigeon"} {...others} />);
}

export default Component;
