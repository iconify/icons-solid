import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xd8sicbkt.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aszp5ybog.css';
import '../../css/m/m11579jzy.css';
import '../../css/o/o49jzbcjj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary xd8sicbkt"/><g class="dt0cm9dhy primary"><path class="aszp5ybog"/><path class="m11579jzy"/><path class="o49jzbcjj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:film-plus-duo"} {...others} />);
}

export default Component;
