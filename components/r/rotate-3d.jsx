import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a6odftksa.css';
import '../../css/j/ja4k3f1jw.css';
import '../../css/g/g6ens0xwa.css';
import '../../css/j/ju_osz_8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="a6odftksa"/><path class="ja4k3f1jw"/><path class="g6ens0xwa"/><path class="ju_osz_8u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:rotate-3d"} {...others} />);
}

export default Component;
