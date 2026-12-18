import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hhua-gz3s.css';
import '../../css/z/zrfaydb3z.css';
import '../../css/g/gs4yt5b2c.css';
import '../../css/o/oxhs_p4zw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hhua-gz3s"/><path class="zrfaydb3z"/><path class="gs4yt5b2c"/><path class="oxhs_p4zw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:documents"} {...others} />);
}

export default Component;
