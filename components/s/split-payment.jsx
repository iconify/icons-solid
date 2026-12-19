import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy2c45nbj.css';
import '../../css/u/ud6gghb9t.css';
import '../../css/i/ivcvr9vgr.css';
import '../../css/e/eh4zjsboz.css';
import '../../css/s/soc60zx5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xy2c45nbj"/><rect class="ud6gghb9t"/><rect class="ivcvr9vgr"/><rect class="eh4zjsboz"/><path class="soc60zx5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:split-payment"} {...others} />);
}

export default Component;
