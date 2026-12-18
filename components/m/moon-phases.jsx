import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ntpd7fc4k.css';
import '../../css/q/qtwgzldcr.css';
import '../../css/s/sk4qikmgr.css';
import '../../css/z/z-l10bb-g.css';
import '../../css/d/d0pghrbaw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ntpd7fc4k"/><circle class="qtwgzldcr"/><circle class="sk4qikmgr"/><circle class="z-l10bb-g"/><path class="d0pghrbaw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moon-phases"} {...others} />);
}

export default Component;
