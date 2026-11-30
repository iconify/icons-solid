import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ymoeqxkzq.css';
import '../../css/v/v2ko33bap.css';
import '../../css/b/bjt7fm0rp.css';
import '../../css/a/aojze_b3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ymoeqxkzq"/><path class="v2ko33bap"/><path class="bjt7fm0rp"/><path class="aojze_b3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:radio-tower"} {...others} />);
}

export default Component;
