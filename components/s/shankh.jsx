import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/z/z5anfhbzl.css';
import '../../css/l/l1anxuh_j.css';
import '../../css/w/wqeas5g9g.css';
import '../../css/g/gr27nxbub.css';
import '../../css/j/jc_4nj2ty.css';
import '../../css/n/nzh1hnibv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="wm-shadow z5anfhbzl"/><path class="l1anxuh_j wm-shadow"/><path class="wm-shadow wqeas5g9g"/><path class="gr27nxbub wm-k"/><path class="jc_4nj2ty wm-k"/><path class="nzh1hnibv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:shankh"} {...others} />);
}

export default Component;
