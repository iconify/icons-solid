import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vb5aqubwk.css';
import '../../css/x/xeizqobeh.css';
import '../../css/w/wj-_e7b2c.css';
import '../../css/a/aftjmibkh.css';
import '../../css/d/dl1o3sbma.css';
import '../../css/z/zl9yq-bdw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="vb5aqubwk wm-shadow"/><path class="wm-shadow xeizqobeh"/><path class="wj-_e7b2c"/><path class="aftjmibkh"/><path class="dl1o3sbma"/><path class="zl9yq-bdw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:motorcycle"} {...others} />);
}

export default Component;
