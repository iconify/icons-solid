import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yeafwinwz.css';
import '../../css/u/urm7d4bsm.css';
import '../../css/c/crv3xibrl.css';
import '../../css/c/cq2fsmb7y.css';
import '../../css/z/zl9x75t5x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yeafwinwz"/><path class="urm7d4bsm"/><path class="crv3xibrl"/><path class="cq2fsmb7y"/><path class="zl9x75t5x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:globe-solid"} {...others} />);
}

export default Component;
