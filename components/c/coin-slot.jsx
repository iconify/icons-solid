import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bzf7pkbkv.css';
import '../../css/l/l-mfh3bmd.css';
import '../../css/g/gnz711b4w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="bzf7pkbkv"/><path class="l-mfh3bmd"/><path class="gnz711b4w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coin-slot"} {...others} />);
}

export default Component;
