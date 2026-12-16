import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xjtzic5qw.css';
import '../../css/u/u3gsb7b2a.css';
import '../../css/z/zemn359yy.css';
import '../../css/k/k0-ooc1bp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-k xjtzic5qw"/><path class="u3gsb7b2a"/><path class="zemn359yy"/><path class="k0-ooc1bp wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:spray-can"} {...others} />);
}

export default Component;
