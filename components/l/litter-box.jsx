import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fmqf54-ne.css';
import '../../css/z/zce6hjkyd.css';
import '../../css/c/cx-_gs83r.css';
import '../../css/p/p59nndebr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fmqf54-ne"/><circle class="zce6hjkyd"/><circle class="cx-_gs83r"/><circle class="p59nndebr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:litter-box"} {...others} />);
}

export default Component;
