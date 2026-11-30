import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/v/v-qredccz.css';
import '../../css/g/g4s90eb5s.css';
import '../../css/q/q-h99ub9i.css';
import '../../css/x/xfi7mnurt.css';
import '../../css/e/e68h271iz.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="v-qredccz"/><path class="g4s90eb5s"/><path class="q-h99ub9i"/><path class="xfi7mnurt"/><path class="e68h271iz"/><path class="ogac021hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-branch-plus-duotone"} {...others} />);
}

export default Component;
