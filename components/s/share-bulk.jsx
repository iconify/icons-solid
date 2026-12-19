import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lqqyyebbo.css';
import '../../css/o/o0emip9wc.css';
import '../../css/z/zql8s940c.css';
import '../../css/p/po-35gb7b.css';
import '../../css/w/wcjimybya.css';
import '../../css/h/h4aktcctj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lqqyyebbo"/><path class="o0emip9wc"/><path class="zql8s940c"/><path class="po-35gb7b"/><path class="wcjimybya"/><path class="h4aktcctj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:share-bulk"} {...others} />);
}

export default Component;
