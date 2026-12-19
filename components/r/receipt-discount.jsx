import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/d/dn92mx0kl.css';
import '../../css/m/m83t_wbfg.css';
import '../../css/y/yltgegbrx.css';
import '../../css/l/l5kfq4lzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zggie-bju"/><path class="dn92mx0kl"/><path class="m83t_wbfg"/><path class="yltgegbrx"/><path class="l5kfq4lzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-discount"} {...others} />);
}

export default Component;
