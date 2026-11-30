import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/trk9g7bvj.css';
import '../../css/y/y0y0ccsoe.css';
import '../../css/b/bbny96wvw.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/s/spyz-bhkq.css';
import '../../css/f/fjfkz6bwl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="trk9g7bvj"/><path class="y0y0ccsoe"/><path class="bbny96wvw"/><path class="r1f1s9nql"/><path class="spyz-bhkq"/><path class="fjfkz6bwl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:building-duotone"} {...others} />);
}

export default Component;
