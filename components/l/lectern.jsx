import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rb11tbdgv.css';
import '../../css/a/a_tm2cbqy.css';
import '../../css/i/ikxt0bcfk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rb11tbdgv"/><line x1="6" x2="18" y1="20.5" y2="20.5"/><path class="a_tm2cbqy"/><circle class="ikxt0bcfk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lectern"} {...others} />);
}

export default Component;
