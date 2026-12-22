import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lrsgfny_m.css';
import '../../css/z/z4zhbuoct.css';
import '../../css/h/h5q9-ccuy.css';
import '../../css/j/ju69r3q6w.css';
import '../../css/x/x799egirn.css';
import '../../css/r/rdvkcxbxb.css';
import '../../css/e/e6nk_6a-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="lrsgfny_m"/><path class="z4zhbuoct"/><path class="h5q9-ccuy"/><path class="ju69r3q6w"/><path class="x799egirn"/><path class="rdvkcxbxb"/><path class="e6nk_6a-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:book-user"} {...others} />);
}

export default Component;
