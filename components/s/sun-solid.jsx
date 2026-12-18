import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a56v_dn-i.css';
import '../../css/t/t0oz6zovh.css';
import '../../css/x/x3ug5tf2m.css';
import '../../css/t/tel3nhnav.css';
import '../../css/i/imlaucbkd.css';
import '../../css/g/gvs0hn8da.css';
import '../../css/c/cw9ebcb5d.css';
import '../../css/g/glmtffsvx.css';
import '../../css/v/v4eh5tbof.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a56v_dn-i"/><path class="t0oz6zovh"/><path class="x3ug5tf2m"/><path class="tel3nhnav"/><path class="imlaucbkd"/><path class="gvs0hn8da"/><path class="cw9ebcb5d"/><path class="glmtffsvx"/><path class="v4eh5tbof"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:sun-solid"} {...others} />);
}

export default Component;
