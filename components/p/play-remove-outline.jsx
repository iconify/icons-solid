import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zmnibgbbz.css';
import '../../css/r/rhhixjmuo.css';
import '../../css/v/v_fecmbdh.css';
import '../../css/h/hoyuscc7w.css';
import '../../css/z/zw-06gb3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zmnibgbbz"/><path class="rhhixjmuo"/><path class="v_fecmbdh"/><path class="hoyuscc7w"/><path class="zw-06gb3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-remove-outline"} {...others} />);
}

export default Component;
