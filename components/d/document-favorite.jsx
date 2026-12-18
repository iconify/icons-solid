import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to-5kdesz.css';
import '../../css/p/p_8w42_lk.css';
import '../../css/y/yv_t06s8u.css';
import '../../css/w/wxczmvvnm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="to-5kdesz"><path class="p_8w42_lk"/><path class="yv_t06s8u"/><path class="wxczmvvnm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-favorite"} {...others} />);
}

export default Component;
