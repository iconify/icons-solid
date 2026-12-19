import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i89k866pa.css';
import '../../css/u/uuduodfqd.css';
import '../../css/d/d_4-1abqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i89k866pa"/><path class="uuduodfqd"/><path class="d_4-1abqo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-essetional-broken"} {...others} />);
}

export default Component;
