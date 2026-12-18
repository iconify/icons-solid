import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/virf5hb_h.css';
import '../../css/i/ipb_sh-9e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="virf5hb_h"/><path class="ipb_sh-9e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sort-by-time"} {...others} />);
}

export default Component;
