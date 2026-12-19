import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/abqh3rmpd.css';
import '../../css/f/f7n6lwb_f.css';
import '../../css/z/zaho-tbqz.css';
import '../../css/w/w038nzkcm.css';
import '../../css/c/cey8udkcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="abqh3rmpd"/><path class="f7n6lwb_f"/><path class="zaho-tbqz"/><path class="w038nzkcm"/><path class="cey8udkcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shop-remove-bulk"} {...others} />);
}

export default Component;
