import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lceaqzwre.css';
import '../../css/d/drm7m_a1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lceaqzwre"/><path class="drm7m_a1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:rotate-left"} {...others} />);
}

export default Component;
