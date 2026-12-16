import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lvbhtgbrf.css';
import '../../css/g/gzu4aku3y.css';
import '../../css/h/h9geakb7i.css';
import '../../css/e/e6g3sxxto.css';
import '../../css/a/a0784yb3y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="lvbhtgbrf wm-shadow"/><path class="gzu4aku3y wm-shadow"/><path class="h9geakb7i"/><path class="e6g3sxxto"/><path class="a0784yb3y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:fast-forward"} {...others} />);
}

export default Component;
