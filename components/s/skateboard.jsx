import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ez73racxa.css';
import '../../css/l/lzix2xxbz.css';
import '../../css/f/fwh7jejjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ez73racxa"/><circle class="lzix2xxbz"/><circle class="fwh7jejjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:skateboard"} {...others} />);
}

export default Component;
