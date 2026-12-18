import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wr22xz2me.css';
import '../../css/s/seobvyb4q.css';
import '../../css/l/lnu6ssr-l.css';
import '../../css/o/oe34e6bvc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wr22xz2me"/><line x1="9" x2="15" y1="16" y2="16"/><circle class="seobvyb4q"/><circle class="lnu6ssr-l"/><line x1="14.5" x2="12.5" y1="10.5" y2="6.5"/><path class="oe34e6bvc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:convertible"} {...others} />);
}

export default Component;
