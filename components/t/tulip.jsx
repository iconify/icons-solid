import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dgkriibzp.css';
import '../../css/n/n_rdkpbzx.css';
import '../../css/y/y7ois6b7k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dgkriibzp"/><path class="n_rdkpbzx"/><line x1="12" x2="12" y1="14.75" y2="21"/><path class="y7ois6b7k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tulip"} {...others} />);
}

export default Component;
