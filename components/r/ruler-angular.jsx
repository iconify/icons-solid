import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d415467ub.css';
import '../../css/y/ykeqsrf6t.css';
import '../../css/w/wsxfrub5c.css';
import '../../css/l/lv3vcl-mb.css';
import '../../css/c/cpb7cibdz.css';
import '../../css/v/vem6z1bre.css';
import '../../css/n/n1az3kgte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d415467ub"/><path class="ykeqsrf6t"/><path class="wsxfrub5c"/><path class="lv3vcl-mb"/><path class="cpb7cibdz"/><path class="vem6z1bre"/><path class="n1az3kgte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ruler-angular"} {...others} />);
}

export default Component;
