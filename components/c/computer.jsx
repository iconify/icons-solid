import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f7795k86u.css';
import '../../css/b/b2cevfqth.css';
import '../../css/j/jwr4c-b-c.css';
import '../../css/r/rbxvuabpi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="f7795k86u"/><path class="b2cevfqth"/><path class="jwr4c-b-c"/><path class="rbxvuabpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:computer"} {...others} />);
}

export default Component;
