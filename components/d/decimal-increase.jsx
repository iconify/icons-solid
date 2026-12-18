import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/itx3qnt6r.css';
import '../../css/v/vsz0y9bfc.css';
import '../../css/d/dg5doyb_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="itx3qnt6r"/><path class="vsz0y9bfc"/><line x1="7" x2="19.5" y1="17.5" y2="17.5"/><path class="dg5doyb_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:decimal-increase"} {...others} />);
}

export default Component;
