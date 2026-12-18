import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/ta4qz3cyp.css';
import '../../css/y/yxmxuhbgk.css';
import '../../css/o/o45h1253k.css';
import '../../css/b/bin3bjb8z.css';
import '../../css/c/cu1elch6e.css';
import '../../css/j/jomu10b4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ta4qz3cyp"/><path class="yxmxuhbgk"/><circle class="o45h1253k"/><circle class="bin3bjb8z"/><circle class="cu1elch6e"/><circle class="jomu10b4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:password-generator"} {...others} />);
}

export default Component;
