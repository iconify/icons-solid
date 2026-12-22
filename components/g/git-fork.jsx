import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v4mk-3b7t.css';
import '../../css/m/m_t60nbdj.css';
import '../../css/n/n3gwbto0u.css';
import '../../css/j/jetc4i6eg.css';
import '../../css/b/bkm6ep0ab.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="v4mk-3b7t"/><path class="m_t60nbdj"/><path class="n3gwbto0u"/><path class="jetc4i6eg"/><path class="bkm6ep0ab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:git-fork"} {...others} />);
}

export default Component;
