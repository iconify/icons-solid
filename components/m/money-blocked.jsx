import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/ml-xu4zns.css';
import '../../css/h/hgcn8iygo.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/z/zy4ckpb6c.css';
import '../../css/s/smrqubc4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ml-xu4zns"/><path class="hgcn8iygo"/><path class="h7wqe9wcf"/><path class="zy4ckpb6c"/><path class="smrqubc4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:money-blocked"} {...others} />);
}

export default Component;
