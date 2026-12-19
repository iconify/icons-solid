import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m8ymmqi4w.css';
import '../../css/n/ngfgobbzu.css';
import '../../css/k/k5bop8bmy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m8ymmqi4w"/><path class="ngfgobbzu"/><path class="k5bop8bmy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-broken"} {...others} />);
}

export default Component;
