import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xe7bawbvg.css';
import '../../css/a/aipoqzsen.css';
import '../../css/v/vr8dwnb_t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xe7bawbvg"/><path class="aipoqzsen"/><path class="vr8dwnb_t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:suitcase-rolling"} {...others} />);
}

export default Component;
