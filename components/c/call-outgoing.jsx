import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sngrn_w6f.css';
import '../../css/s/szvn2jd1u.css';
import '../../css/n/n97d7xeyd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sngrn_w6f"/><path class="szvn2jd1u"/><path class="n97d7xeyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:call-outgoing"} {...others} />);
}

export default Component;
