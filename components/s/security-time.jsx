import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_55vocag.css';
import '../../css/o/ofh2ln9yc.css';
import '../../css/c/cubpl5m_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x_55vocag"/><path class="ofh2ln9yc"/><path class="cubpl5m_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-time"} {...others} />);
}

export default Component;
