import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z0fnvcgel.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/c/ceqy-90av.css';
import '../../css/m/m80x12bba.css';
import '../../css/l/lrgpo25zy.css';
import '../../css/v/vjw6ofbcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z0fnvcgel"/><path class="apiw5qbyf"/><path class="apiw5qbyf"/><path class="ceqy-90av"/><path class="m80x12bba"/><path class="lrgpo25zy"/><path class="vjw6ofbcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:database-zap-duotone"} {...others} />);
}

export default Component;
