import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/owc5bpb9f.css';
import '../../css/s/s_wp055nf.css';
import '../../css/x/xenr55hzn.css';
import '../../css/s/st7jxwbrg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="owc5bpb9f"/><line x1="9" x2="15" y1="17" y2="17"/><circle class="s_wp055nf"/><circle class="xenr55hzn"/><line x1="9" x2="5.5" y1="13" y2="5.5"/><path class="st7jxwbrg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tow-truck"} {...others} />);
}

export default Component;
